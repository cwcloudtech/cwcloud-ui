import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import AllowCookiesFooter from '../../Components/AllowCookiesFooter/AllowCookiesFooter';
import GlobalContext from '../../Context/GlobalContext';

jest.mock('../../Components/Translate/Translate', () => ({
  __esModule: true,
  default: ({ content }: any) => <span>{content}</span>
}));

const mockAllowCookies = jest.fn();
interface MockGlobalContextProviderProps {
  children: React.ReactNode;
}

const MockGlobalContextProvider = ({ children }: MockGlobalContextProviderProps) => (
  <GlobalContext.Provider value={{ allowCookies: mockAllowCookies } as any}>
    {children}
  </GlobalContext.Provider>
);

describe('AllowCookiesFooter', () => {
  test('renders without crashing', () => {
    render(
      <MockGlobalContextProvider>
        <AllowCookiesFooter />
      </MockGlobalContextProvider>
    );
    expect(screen.getByText('cookies.why')).toBeInTheDocument();
    expect(screen.getByText('cookies.learnMore')).toBeInTheDocument();
    expect(screen.getByText('cookies.understand')).toBeInTheDocument();
  });

  test('calls allowCookies on button click', () => {
    render(
      <MockGlobalContextProvider>
        <AllowCookiesFooter />
      </MockGlobalContextProvider>
    );

    fireEvent.click(screen.getByText('cookies.understand'));
    expect(mockAllowCookies).toHaveBeenCalledTimes(1);
  });
});
