interface Todo {
  title: string;
  description: string;
  completed: boolean;
  createdAt?: Date;
}

// Partial - makes all properties optional
type PartialTodo = Partial<Todo>;

// Required - makes all the properties required
type RequiredTodo = Required<Todo>;

// Readonly - makes all the properties read only
type ReadOnlyTodo = Readonly<Todo>;

// Pick - picks specific properties
type TodoPreview = Pick<Todo, "title" | "completed">;

// Omit - omits specific properties
type TodoWithOutDate = Omit<Todo, "createdAt">;

//Record - construct object type with specific key and value type
type PageInfo = {
  title: string;
  url: string;
};

type Page = "home" | "about" | "contact";

let page: Record<Page, PageInfo> = {
  home: {
    title: "home",
    url: "/home",
  },
  about: {
    title: "",
    url: "",
  },
  contact: {
    title: "",
    url: "",
  },
};

console.log(page);

//ReturnType - get return type of a function
function createUser() {
  return {
    id: 1,
    name: "Naveen",
    email: "naveen@gmail.com",
  };
}

type User = ReturnType<typeof createUser>;
