import { useEffect, useState } from "react";
import { Autocomplete, TextField } from "@mui/material";
import { Modal, ModalHeader, ModalBody, ModalFooter } from "reactstrap";
import LoadingButton from "../../LoadingButton/LoadingButton";
import Translate from "../../Translate/Translate";
import counterpart from "../../../utils/counterpart";
import axios from "../../../utils/axios";

interface UpgradeOfferModalProps {
  isOpen: boolean;
  toggle: () => void;
  instance: any;
  onSave: (type: any) => void;
  loading: boolean;
}

// Picks another type among the ones of the zone of the instance. The API only records it
// in the database: the server itself isn't resized.
const UpgradeOfferModal = ({ isOpen, toggle, instance, onSave, loading }: UpgradeOfferModalProps) => {
  const [types, setTypes] = useState<any[]>([]);
  const [loadingTypes, setLoadingTypes] = useState(false);
  const [type, setType] = useState<any>(null);
  const { provider, region, zone, type: currentType } = instance;

  useEffect(() => {
    if (!isOpen) return undefined;
    let cancelled = false;
    setType(null);
    setTypes([]);
    setLoadingTypes(true);
    axios
      .get(`/provider/${provider}/instance/${region}/${zone}`)
      .then((res) => !cancelled && setTypes(res.data.types || []))
      .catch(() => {})
      .finally(() => !cancelled && setLoadingTypes(false));
    return () => {
      cancelled = true;
    };
  }, [isOpen, provider, region, zone]);

  return (
    <Modal centered isOpen={isOpen} toggle={toggle}>
      <ModalHeader toggle={toggle}>
        <Translate content="dashboard.instanceOverview.upgradeOffer.title" />
      </ModalHeader>
      <ModalBody>
        <p>
          <Translate content="dashboard.instanceOverview.upgradeOffer.current" />{" "}
          <strong>{currentType}</strong>
        </p>
        <Autocomplete
          id="upgrade-offer-type"
          disablePortal
          value={type}
          onChange={(event, newValue: any) => setType(newValue)}
          options={types.filter((t) => t !== currentType)}
          loading={loadingTypes}
          loadingText={counterpart("dashboard.instanceOverview.upgradeOffer.loading")}
          noOptionsText={counterpart("dashboard.instanceOverview.upgradeOffer.noType")}
          renderInput={(params) => (
            <TextField {...params} label={counterpart("dashboard.instanceOverview.upgradeOffer.newType")} />
          )}
        />
        <p style={{ marginTop: "15px", marginBottom: 0, fontSize: "14px" }}>
          <Translate content="dashboard.instanceOverview.upgradeOffer.databaseOnly" />
        </p>
      </ModalBody>
      <ModalFooter>
        <LoadingButton
          icon="fa-solid fa-floppy-disk"
          loading={loading}
          disabled={!type}
          onClick={() => onSave(type)}
          style={{ width: "100%" }}
        >
          <Translate content="dashboard.instanceOverview.upgradeOffer.save" />
        </LoadingButton>
      </ModalFooter>
    </Modal>
  );
};

export default UpgradeOfferModal;
