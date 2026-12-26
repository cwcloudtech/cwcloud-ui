import TransferModal from "./TransferModal";

interface TransferProjectModalProps {
  [prop: string]: any;
}

const TransferProjectModal = (props: TransferProjectModalProps) => {
  return (
    <TransferModal
      {...props}
      title="dashboard.projectOverview.fields.transferTitle"
    />
  );
};

export default TransferProjectModal;
