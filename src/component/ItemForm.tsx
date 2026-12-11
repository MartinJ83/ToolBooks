// 1. external packages
import { useState } from "react";
import { StyleSheet, View } from "react-native";
// 2. components, hooks
import AppButton from "./AppButton";
import Chip from "./Chip";
import ErrorMessage from "./ErrorMessage";
import Field from "./Field";
import InputFields from "./InputFields";
import { useFormError } from "../hooks/useFormError";
// 3. data, types, styles, texts
import type { ClothesItem, Item, ToolItem } from "../types/user";
import { strings } from "../screens/strings";

type ToolCondition = ToolItem["details"]["condition"];
type ClothesCondition = ClothesItem["details"]["condition"];

const TOOL_CONDITIONS: ToolCondition[] = ["new", "good", "worn"];
const CLOTHES_CONDITIONS: ClothesCondition[] = ["new", "good", "worn", "new with price tag"];

// Start values for every field. Fields the category doesn't use stay empty.
const getInitialFields = (item: Item) => {
  const empty = { author: "", isbn: "", brand: "", model: "", size: "", condition: "" };
  switch (item.category) {
    case "book":
      return { ...empty, author: item.details.author, isbn: item.details.isbn ?? "" };
    case "tool":
      return { ...empty, brand: item.details.brand, model: item.details.model, condition: item.details.condition };
    case "clothes":
      return { ...empty, brand: item.details.brand, size: item.details.size, condition: item.details.condition };
  }
};

type Props = {
  item: Item; // the start values (an existing item, or an empty one)
  submitLabel: string;
  onSubmit: (item: Item) => void;
};

// The fields for an item's name and its category's details.
// Used by both the edit page and the add page.
const ItemForm = ({ item, submitLabel, onSubmit }: Props) => {
  const initial = getInitialFields(item);
  const { error, setError, clearOnChange } = useFormError();
  const [name, setName] = useState(item.name);
  const [author, setAuthor] = useState(initial.author);
  const [isbn, setIsbn] = useState(initial.isbn);
  const [brand, setBrand] = useState(initial.brand);
  const [model, setModel] = useState(initial.model);
  const [size, setSize] = useState(initial.size);
  const [condition, setCondition] = useState(initial.condition);

  const buildItem = (): Item => {
    const trimmedName = name.trim();
    switch (item.category) {
      case "book":
        return {
          ...item,
          name: trimmedName,
          details: { author: author.trim(), isbn: isbn.trim() || null },
        };
      case "tool":
        return {
          ...item,
          name: trimmedName,
          details: { brand: brand.trim(), model: model.trim(), condition: condition as ToolCondition },
        };
      case "clothes":
        return {
          ...item,
          name: trimmedName,
          details: { brand: brand.trim(), size: size.trim(), condition: condition as ClothesCondition },
        };
    }
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      setError(strings.editItem.nameRequired);
      return;
    }
    onSubmit(buildItem());
  };

  const conditions = item.category === "tool" ? TOOL_CONDITIONS : CLOTHES_CONDITIONS;

  return (
    <View style={styles.form}>
      <Field label={strings.editItem.name}>
        <InputFields value={name} onChangeText={clearOnChange(setName)} />
      </Field>

      {item.category === "book" && (
        <>
          <Field label={strings.editItem.author}>
            <InputFields type="name" value={author} onChangeText={setAuthor} />
          </Field>
          <Field label={strings.editItem.isbn}>
            <InputFields value={isbn} onChangeText={setIsbn} />
          </Field>
        </>
      )}

      {item.category !== "book" && (
        <Field label={strings.editItem.brand}>
          <InputFields value={brand} onChangeText={setBrand} />
        </Field>
      )}

      {item.category === "tool" && (
        <Field label={strings.editItem.model}>
          <InputFields value={model} onChangeText={setModel} />
        </Field>
      )}

      {item.category === "clothes" && (
        <Field label={strings.editItem.size}>
          <InputFields value={size} onChangeText={setSize} />
        </Field>
      )}

      {item.category !== "book" && (
        <Field label={strings.editItem.condition}>
          <View style={styles.chips}>
            {conditions.map((option) => (
              <Chip
                key={option}
                label={option}
                selected={condition === option}
                onPress={() => setCondition(option)}
              />
            ))}
          </View>
        </Field>
      )}

      <ErrorMessage message={error} />
      <AppButton title={submitLabel} onPress={handleSubmit} />
    </View>
  );
};

export default ItemForm;

const styles = StyleSheet.create({
  form: {
    gap: 20,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap", // long options like "new with price tag" move to the next line
    gap: 8,
  },
});
