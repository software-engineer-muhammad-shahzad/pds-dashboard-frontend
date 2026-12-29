export type SimpleField = {
  name: string;
  label: string;
  type: "text" | "textarea" | "lines" | "image" | "toggle";
};

/** A repeatable group, such as a list of values that each have a title and text. */
export type GroupField = { name: string; label: string; type: "group"; fields: SimpleField[] };

export type Field = SimpleField | GroupField;

/** Images are a Blob once uploaded, or a path for those shipped with the app. */
export type Value = string | boolean | Blob | null | string[] | Entry[];
export type Entry = { [name: string]: Value };
export type Item = Entry & { id: string };

export type Section = {
  key: string;
  label: string;
  description: string;
  fields: Field[];
} & ({ kind: "single" } | { kind: "collection"; itemName: string; titleField: string });

export type SectionData = Entry | Item[];
