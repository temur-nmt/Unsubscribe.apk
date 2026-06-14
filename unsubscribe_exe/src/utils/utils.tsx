const fetchProducts = async (url:string) => {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("Error occured while fetching the data.");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error while fetching data:", error)
    }
};

export default fetchProducts