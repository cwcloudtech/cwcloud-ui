// The full name of a record: some providers list it relative to its zone, others with it.
// A zone without any dot is the name of a managed zone (GCP), not a domain.
export const dnsRecordName = ({ record, zone }: any) => {
  const name = record || "";
  if (!zone || !zone.includes(".")) return name;
  if (name === "" || name === "@") return zone;
  return name === zone || name.endsWith(`.${zone}`) ? name : `${name}.${zone}`;
};

// The value of a record as it's shown: there may be several ones, or none.
export const dnsRecordData = (data: any) => (Array.isArray(data) ? data.join(" | ") : `${data ?? ""}`.replace(/,/g, " | "));
