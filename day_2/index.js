import fs from "fs/promises";

const writeFileAsync = async (path, data) => {
    try {
        await fs.writeFile(path, data);
        console.log("Data has been written successfully");
    } catch (error) {
        console.log("Unable to write data");
        console.error(error);
    }
};

writeFileAsync(
    "example.txt",
    "this data is written through async function"
);
