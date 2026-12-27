"use client";

import { TagIcon } from "@phosphor-icons/react";
import { useState, useTransition } from "react";
import { useDebouncedCallback } from "use-debounce";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import { InputGroupAddon } from "@/components/ui/input-group";
import { searchServices } from "../actions";

type Service = { id: string; name: string };

export function ServiceSelect({ defaultValue }: { defaultValue?: Service }) {
  const [services, setServices] = useState<Service[]>([]);
  const [selected, setSelected] = useState<Service | null>(
    defaultValue ?? null,
  );
  const [_pending, startTransiton] = useTransition();
  const handleSearch = useDebouncedCallback((query: string) => {
    startTransiton(async () => {
      const services = await searchServices(query);
      setServices(services);
    });
  }, 300);
  return (
    <>
      <Combobox
        items={services}
        value={selected}
        onValueChange={setSelected}
        itemToStringValue={(item) => item.id}
        itemToStringLabel={(item) => item.name}
      >
        <ComboboxInput
          placeholder="Select a service"
          id="service"
          onChange={(e) => handleSearch(e.target.value)}
        >
          <InputGroupAddon>
            <TagIcon />
          </InputGroupAddon>
        </ComboboxInput>
        <ComboboxContent>
          <ComboboxEmpty>No service found.</ComboboxEmpty>
          <ComboboxList>
            {(item: Service) => (
              <ComboboxItem key={item.id} value={item}>
                {item.name}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <input type="hidden" name="service_id" value={selected?.id ?? ""} />
    </>
  );
}
