import { format } from "date-fns";

export function formattedDate(dCreate: string, dUpdate: string) {
  const dateCreate = dCreate;
  const dateUpdate = dUpdate;

  const dateC = new Date(dateCreate);
  const dateU = new Date(dateUpdate);

  const formattedDateC = format(dateC, "dd MMMM yyyy, HH:mm");
  const formattedDateU = format(dateU, "dd MMMM yyyy, HH:mm");

  return { formattedDateC, formattedDateU };
}
