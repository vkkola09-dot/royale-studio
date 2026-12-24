export type Friend = {
  id: string;
  avatar: number;
  name: string;
  level: number;
  online: boolean;
  status: string;
};
export type FriendRequest = {
  id: string;
  avatar: number;
  name: string;
  level: number;
  mutual: number;
};
export type Suggestion = {
  id: string;
  avatar: number;
  name: string;
  level: number;
  playerId: string;
};
export type FriendsData = {
  friends: Friend[];
  requests: FriendRequest[];
  pool: Suggestion[];
  sent: string[];
};

const wait = (ms = 420) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function loadFriends(): Promise<FriendsData> {
  await wait();
  return {
    friends: [
      {
        id: "f1",
        avatar: 1,
        name: "Neon",
        level: 7,
        online: true,
        status: "At a Teen Patti table",
      },
      { id: "f2", avatar: 7, name: "Sylva", level: 4, online: true, status: "In the lobby" },
      { id: "f3", avatar: 11, name: "Ria", level: 9, online: false, status: "Last seen 2h ago" },
      {
        id: "f4",
        avatar: 4,
        name: "Rowan",
        level: 2,
        online: false,
        status: "Last seen yesterday",
      },
    ],
    requests: [
      { id: "r1", avatar: 5, name: "Cyra", level: 6, mutual: 2 },
      { id: "r2", avatar: 8, name: "Max", level: 3, mutual: 1 },
    ],
    pool: [
      { id: "p1", avatar: 0, name: "Ember", level: 5, playerId: "1007276810021" },
      { id: "p2", avatar: 9, name: "Leo", level: 8, playerId: "1007276813310" },
      { id: "p3", avatar: 13, name: "Cosmo", level: 2, playerId: "1007276815544" },
      { id: "p4", avatar: 12, name: "Volt", level: 11, playerId: "1007276819876" },
    ],
    sent: [],
  };
}
