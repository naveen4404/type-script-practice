// string literal types
// direction can have those values only
let direction: "north" | "south" | "east" | "west";
direction = "north";

// numerical literals

let diceRoll: 1 | 2 | 3 | 4 | 5 | 6;
diceRoll = 1;

// combining with other types

type SuccessResponse = {
  status: "success";
  data: any;
};

type ErrorResponse = {
  status: "error";
  message: string;
};

// status can have the values success or error
type ApiResponse = SuccessResponse | ErrorResponse;

let response: ApiResponse = {
  //status :"bad_request", (can not use anything other than success or error)
  status: "error",
  message: "Something went wrong",
};
