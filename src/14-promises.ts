// Promise
function fetchUser(id: number): Promise<{
  id: number;
  name: string;
}> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject({ message: "Error" });
    }, 2000);
  });
}

// Async and await
async function getUserName(id: number): Promise<void> {
  try {
    const user = await fetchUser(id);
    console.log(user.name);
  } catch (error) {
    console.log("Error fetching user ", error);
  }
}

getUserName(1);

// Generic async function
async function getData<T>(url: string): Promise<T> {
  const response = await fetch(url);
  return response.json();
}
