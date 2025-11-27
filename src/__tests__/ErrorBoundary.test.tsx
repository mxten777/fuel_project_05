/// <reference types="jest" />
/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ErrorBoundary from '../components/ErrorBoundary/ErrorBoundary';

// 에러를 발생시키는 컴포넌트
const ErrorComponent = () => {
  throw new Error('Test error');
};

// 에러를 발생시키는 버튼 컴포넌트
const ErrorButton = () => {
  const [shouldError, setShouldError] = React.useState(false);

  if (shouldError) {
    throw new Error('Button error');
  }

  return (
    <button onClick={() => setShouldError(true)}>
      Trigger Error
    </button>
  );
};

describe('ErrorBoundary', () => {
  beforeEach(() => {
    // 콘솔 에러 모킹
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('정상적인 컴포넌트는 에러 없이 렌더링된다', () => {
    render(
      <ErrorBoundary>
        <div>Normal Component</div>
      </ErrorBoundary>
    );

    expect(screen.getByText('Normal Component')).toBeInTheDocument();
  });

  test('에러가 발생하면 폴백 UI가 표시된다', () => {
    render(
      <ErrorBoundary>
        <ErrorComponent />
      </ErrorBoundary>
    );

    expect(screen.getByText('문제가 발생했습니다')).toBeInTheDocument();
    expect(screen.getByText('페이지 새로고침')).toBeInTheDocument();
  });

  test('커스텀 폴백이 제공되면 그것을 사용한다', () => {
    const fallback = <div>Custom Fallback</div>;

    render(
      <ErrorBoundary fallback={fallback}>
        <ErrorComponent />
      </ErrorBoundary>
    );

    expect(screen.getByText('Custom Fallback')).toBeInTheDocument();
  });

  test('onError 콜백이 호출된다', () => {
    const mockOnError = jest.fn();

    render(
      <ErrorBoundary onError={mockOnError}>
        <ErrorComponent />
      </ErrorBoundary>
    );

    expect(mockOnError).toHaveBeenCalledTimes(1);
    expect(mockOnError).toHaveBeenCalledWith(
      expect.any(Error),
      expect.objectContaining({
        componentStack: expect.any(String),
      })
    );
  });

  test('다시 시도 버튼이 작동한다', () => {
    render(
      <ErrorBoundary>
        <ErrorButton />
      </ErrorBoundary>
    );

    // 에러 트리거
    fireEvent.click(screen.getByText('Trigger Error'));

    expect(screen.getByText('문제가 발생했습니다')).toBeInTheDocument();

    // 다시 시도 버튼 찾기 (버튼 요소로)
    const retryButton = screen.getByRole('button', { name: /다시 시도/ });
    fireEvent.click(retryButton);

    // 에러가 리셋되었으므로 다시 버튼이 표시됨
    expect(screen.getByText('Trigger Error')).toBeInTheDocument();
  });

  test('최대 재시도 횟수를 초과하면 재시도 버튼이 사라진다', () => {
    render(
      <ErrorBoundary>
        <ErrorButton />
      </ErrorBoundary>
    );

    // 4번 에러 발생 (최대 3번 재시도)
    for (let i = 0; i < 4; i++) {
      if (screen.queryByText('Trigger Error')) {
        fireEvent.click(screen.getByText('Trigger Error'));
      }
      const retryButton = screen.queryByRole('button', { name: /다시 시도/ });
      if (retryButton) {
        fireEvent.click(retryButton);
      }
    }

    expect(screen.queryByRole('button', { name: /다시 시도/ })).not.toBeInTheDocument();
  });

  test('개발 모드에서 에러 세부 정보가 표시된다', () => {
    // NODE_ENV를 development로 설정
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'development';

    render(
      <ErrorBoundary>
        <ErrorComponent />
      </ErrorBoundary>
    );

    expect(screen.getByText('오류 세부 정보 (개발자용)')).toBeInTheDocument();

    // 원래 값으로 복원
    process.env.NODE_ENV = originalEnv;
  });

  test('프로덕션 모드에서는 에러 세부 정보가 표시되지 않는다', () => {
    // NODE_ENV를 production으로 설정
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';

    render(
      <ErrorBoundary>
        <ErrorComponent />
      </ErrorBoundary>
    );

    expect(screen.queryByText('오류 세부 정보 (개발자용)')).not.toBeInTheDocument();

    // 원래 값으로 복원
    process.env.NODE_ENV = originalEnv;
  });
});