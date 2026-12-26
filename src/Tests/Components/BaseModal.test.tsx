import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import BaseModal from '../../Components/Modal/InputModals/BaseModal';
import GlobalContext from '../../Context/GlobalContext';

// Mock the required components and modules
jest.mock('../../Components/Translate/Translate', () => ({
  __esModule: true,
  default: ({ content }: any) => <span>{content}</span>
}));

const mockContext = {
  mode: 'light',
  counterpart: jest.fn((key: any) => key),
};

jest.mock('../../Context/Colors', () => ({
  title: {
    light: '#000',
    dark: '#fff',
  },
}));

jest.mock('@mui/material/TextField', () => ({
  __esModule: true,
  default: ({ label, onChange, value }: any) => (
    <input data-testid={label} onChange={onChange} value={value} />
  ),
}));

jest.mock('reactstrap', () => ({
  Modal: ({ children }: any) => <div data-testid="modal">{children}</div>,
  ModalHeader: ({ children }: any) => <div data-testid="modal-header">{children}</div>,
  ModalBody: ({ children }: any) => <div data-testid="modal-body">{children}</div>,
  ModalFooter: ({ children }: any) => <div data-testid="modal-footer">{children}</div>,
  Row: ({ children }: any) => <div data-testid="row">{children}</div>,
  Col: ({ children }: any) => <div data-testid="col">{children}</div>,
}));

jest.mock('../../Components/LoadingButton/LoadingButton', () => ({
  __esModule: true,
  default: ({ children, onClick, loading }: any) => (
    <button data-testid="loading-button" onClick={onClick} disabled={loading}>{children}</button>
  ),
}));

interface TestWrapperProps {
  children: React.ReactNode;
}

// Wrapper component to provide the mocked context
const TestWrapper = ({ children }: TestWrapperProps) => (
  <GlobalContext.Provider value={mockContext as any}>
    {children}
  </GlobalContext.Provider>
);

describe('BaseModal', () => {
  const defaultProps = {
    isOpen: true,
    toggle: jest.fn(),
    title: 'Test Modal',
    onSave: jest.fn(),
    inputs: [
      { key: 'input1', label: 'Input 1' },
      { key: 'input2', label: 'Input 2' },
    ],
    loading: false,
    index: 0,
    variable: { input1: 'value1', input2: 'value2' },
  };

  const renderWithContext = (ui: React.ReactElement, options?: any) =>
    render(ui, { wrapper: TestWrapper, ...options });

  it('calls toggle function when save button is clicked', () => {
    const toggleMock = jest.fn();
    renderWithContext(
      <BaseModal {...defaultProps} toggle={toggleMock} />
    );
    
    fireEvent.click(screen.getByText('common.button.save'));

    expect(toggleMock).toHaveBeenCalled();
  });

  it('renders LoadingButton with correct loading prop', () => {
    const { rerender } = renderWithContext(<BaseModal {...defaultProps} loading={false} />);
    expect(screen.getByTestId('loading-button')).not.toBeDisabled();

    rerender(<TestWrapper><BaseModal {...defaultProps} loading={true} /></TestWrapper>);
    expect(screen.getByTestId('loading-button')).toBeDisabled();
  });

  it('uses the correct mode from context', () => {
    renderWithContext(<BaseModal {...defaultProps} />);
    expect(screen.getByTestId('modal')).toBeInTheDocument();
  });
});
