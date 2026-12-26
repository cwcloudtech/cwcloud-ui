import TransferModal from "./TransferModal";

interface TransferRegistryModalProps {
  [prop: string]: any;
}

const TransferRegistryModal = (props: TransferRegistryModalProps) => {
  return (
    <TransferModal
      {...props}
      title="dashboard.registryOverview.fields.transferTitle"
    />
  );
};

export default TransferRegistryModal;
