import TransferModal from "./TransferModal";

interface TransferBucketModalProps {
  [prop: string]: any;
}

const TransferBucketModal = (props: TransferBucketModalProps) => {
  return (
    <TransferModal
      {...props}
      title="dashboard.bucketOverview.fields.transferTitle"
    />
  );
};

export default TransferBucketModal;
