export const getPosts = async() => {
   const response = await fetch("https://jsonplaceholder.typicode.com/posts",{
        method: "GET",
    });
    return await response.json();
};
export const getRandom = async() => {
    const response = await fetch("https://fakerapi.it/api/v1/users?_quantity=10",{
        method:"GET",
    });
    return await response.json();
}

export const getRandomUser = getRandom;
