export const dateFormattedDate = ({ dateValue }: { dateValue: any }) => {
  const date = new Date(dateValue);

  return date.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

export const dateFormattedDateWithTime = ({
  dateValue,
}: {
  dateValue: any;
}) => {
  const date = new Date(dateValue);

  return date.toLocaleString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const dateEpochFutureTime = ({
  futureInMinute,
}: {
  futureInMinute: number;
}) => {
  const date = Date.now();

  return date + futureInMinute * 60 * 1000;
};

export const dateEpoch = ({ dateValue }: { dateValue: any }) => {
  const date = new Date(dateValue);

  return date.getTime();
};

export const dateFormatDateForInput = ({ date }: { date: Date }) => {
  const pad = (n: number) => String(n).padStart(2, "0");

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

export const dateformatDateToLocalInputValue = ({date}: {date: Date}) => {
  const offset = date.getTimezoneOffset();
  const localDate = new Date(date.getTime() - offset * 60000);
  return localDate.toISOString().slice(0, 16);
}

export const dateStringDate = ({ date }: { date?: Date | string | null } = {}): string => {
  const d = date ? new Date(date) : new Date();
  const offset = d.getTimezoneOffset();
  const localDate = new Date(d.getTime() - offset * 60000);
  return localDate.toISOString().slice(0, 16);
};
