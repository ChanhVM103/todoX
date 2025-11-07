// Centralized UI data for filters and date options

export const options = [
  { label: "Tất cả thời gian", value: "all" },
  { label: "Hôm nay", value: "today" },
  { label: "Tuần này", value: "this-week" },
  { label: "Tháng này", value: "this-month" },
  { label: "Năm nay", value: "this-year" },
];

export const FilterType: Record<string, string> = {
  all: "tất cả",
  active: "đang làm",
  completed: "hoàn thành",
};
