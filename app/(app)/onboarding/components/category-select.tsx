"use client";

import { TagIcon } from "@phosphor-icons/react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { InputGroupAddon } from "@/components/ui/input-group";
import { BUSINESS_CATEGORIES } from "@/constants";

export function CategorySelect() {
  return (
    <Combobox items={BUSINESS_CATEGORIES}>
      <ComboboxInput
        placeholder="Select a category"
        id="category"
        name="category"
      >
        <InputGroupAddon>
          <TagIcon />
        </InputGroupAddon>
      </ComboboxInput>
      <ComboboxContent>
        <ComboboxEmpty>No category found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
