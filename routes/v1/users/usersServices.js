module.exports = {
    getTimeStamp : () => {
        const currentDate = new Date();
        const formattedTimestamp = currentDate.toISOString();
        return formattedTimestamp
    }
}