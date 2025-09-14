
let school = [
    {
        name: 'Kerme-Too',
        year: 2000
    },
     {
        name: 'Kerme-Too',
        document:true
    },
     {
        name: 'Kerme-Too',
        count_schoolBoy: 40
    },
]


let [school1, school2, school3] = school;
school.map((schooll) => {
   console.log(`
    name: ${schooll?.name ?? 'unknow'}
    year: ${schooll?.year ?? '0000'} 
    document: ${schooll?.document ?? false}
    count_schoolBoy: ${schooll?.count_schoolBoy ?? 0}
    `);
})