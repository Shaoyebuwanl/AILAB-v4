export type GroupFeedItem = {
  id: string;
  name: string;
  action: "completed" | "streak" | "shared";
  detail: string;
  timeLabel: string;
  cheers: number;
};

export const mockGroupsData = {
  inviteTitle: "Learn faster with friends",
  inviteBody:
    "Invite a few people from your learning circle and keep each other motivated with tiny wins.",
  inviteCta: "Invite Friends",
  feed: [
    {
      id: "feed-1",
      name: "Mia",
      action: "completed",
      detail: "completed Lesson 4 in AI Editing",
      timeLabel: "2m ago",
      cheers: 8,
    },
    {
      id: "feed-2",
      name: "Ethan",
      action: "streak",
      detail: "kept a 6-day learning streak going",
      timeLabel: "15m ago",
      cheers: 5,
    },
    {
      id: "feed-3",
      name: "Ava",
      action: "shared",
      detail: "shared a new avatar intro project",
      timeLabel: "42m ago",
      cheers: 11,
    },
    {
      id: "feed-4",
      name: "Leo",
      action: "completed",
      detail: "finished a Vibe Coding challenge",
      timeLabel: "1h ago",
      cheers: 6,
    },
  ] satisfies GroupFeedItem[],
};
