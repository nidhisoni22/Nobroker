import xlsx from 'xlsx';

export function getTestData(tcId) {
        const workbook = xlsx.readFile('tests/data/UserInput.xlsx');
        const sheet = workbook.Sheets['TESTDATA'];
        const data = xlsx.utils.sheet_to_json(sheet);
        return data.find(row => row.TC_ID === tcId); // returrns the row matched with our id.
}
