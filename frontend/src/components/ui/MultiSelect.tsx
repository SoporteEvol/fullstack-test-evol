import Select from "react-select";
import { useField, useFormikContext } from "formik";
interface Props {
  name: string,
  options: string[]
}
export function MultiSelect ({ name, options }: Props) {
  const [field] = useField<string[]>(name);
  const { setFieldValue } = useFormikContext();

  const formattedOptions = options.map((opt) => ({ value: opt, label: opt }));

  return (
    <Select
      isMulti
      name={name}
      options={formattedOptions}
      value={formattedOptions.filter((opt) => field.value.includes(opt.value))}
      onChange={(selected) => {
        const values = selected.map((opt) => opt.value);
        setFieldValue(name, values);
      }}
      className="min-w-[150px] text-sm"
      classNamePrefix="select"
      placeholder="Selecciona categorías"
    />
  );
}