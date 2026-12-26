import * as React from "react";
import * as yaml from "js-yaml";
import axiosInstance from "../../utils/axios";

function useConfigMapFormYaml(props?: any) {
    const [yamlValue, setYamlValue] = React.useState("");

    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        axiosInstance
            .get("/admin/kubernetes/object/templates/values?kind=configmap")
            .then((response) => {
                setYamlValue(response.data);
            })
            .catch((error: any) => {
                console.log(error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const updateValues = (data: any, type: any) => {
        if (!yamlValue || !data) return;
        const yamlObject = yaml.load(yamlValue) as any;
        switch (type) {
            case "metadata":
                yamlObject.name = data.name;
                yamlObject.namespace = data.namespace;
                if (data.description !== '') {
                    yamlObject.annotations['field.cattle.io/description'] = data.description;
                }
                if ('field.cattle.io/description' in yamlObject.annotations && data.description === '') {
                    delete yamlObject.annotations['field.cattle.io/description'];
                }
                break;
            case "annotations":
                const description = yamlObject.annotations['field.cattle.io/description'];
                yamlObject.annotations = {};
                if (description) {
                    yamlObject.annotations['field.cattle.io/description'] = description;
                }
                data.forEach(({ key, value }: any) => {
                    yamlObject.annotations[key] = value;
                });
                break;
            case "labels":
                yamlObject.labels = {};
                data.forEach(({ key, value }: any) => {
                    yamlObject.labels[key] = value;
                });
                break;
            case 'data':
                yamlObject.data = {}
                data.forEach(({ key, value }: any) => {
                    yamlObject.data[key] = value;
                });
                break;
            case 'binaryData':
                yamlObject.binaryData = {}
                data.forEach(({ key, value }: any) => {
                    yamlObject.binaryData[key] = value;
                });
                break;
            default:
                break;
        }
        const newYamlContent = yaml.dump(yamlObject);

        setYamlValue(newYamlContent);
    };

    return {
        yamlValue,
        loading,
        setYamlValue,
        updateValues,
    };
}

export default useConfigMapFormYaml;
