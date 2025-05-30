import Activity from "@/classes/activity.class";

export const getActivities = async (): Promise<Activity[]> => {
  const response = await fetch(
    "https://api.github.com/repos/Just-a-Spider/info-ambiental/contents/data.json",
    {
      headers: {
        Accept: "application/vnd.github.v3.raw",
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch activities");
  }

  const data = await response.json();

  return data.map((item: any) => Activity.fromJSON(item));
};
