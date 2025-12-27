import xlsx from 'xlsx';

export function address(location){
    const workbook = xlsx.readFile('tests/data/UserInput.xlsx');
            const sheet = workbook.Sheets['BookMySlot'];
            const data = xlsx.utils.sheet_to_json(sheet);
            return data.find(row=>row.locality === location)
  /// we here are checking the location args giiven in func and our row is same 
}