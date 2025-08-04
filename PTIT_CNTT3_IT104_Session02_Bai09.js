function getStudentSummary(student) {
    const { name, age, listMonhoc } = student;

    const scores = listMonhoc.map(item => item.score);
    const total = scores.reduce((sum, score) => sum + score, 0);
    const average = Math.round((total / scores.length) * 100) / 100;

    let classification = "";
    if (average >= 8.5) classification = "Học sinh giỏi";
    else if (average >= 7) classification = "Học sinh khá";
    else if (average >= 5) classification = "Học sinh trung bình";
    else classification = "Học sinh yếu";

    const bestSubject = listMonhoc.reduce((best, curr) =>
        curr.score > best.score ? curr : best
    );
    const worstSubject = listMonhoc.reduce((worst, curr) =>
        curr.score < worst.score ? curr : worst
    );

    return `${name} is ${age} yearl old.\nAverage score: ${average} -> ${classification}.\nBest subject: ${bestSubject.subject} (${bestSubject.score}).\nWeakest subject: ${worstSubject.subject} (${worstSubject.score}).`; 
}


const student = {
    name: "Linh",
    age: 20,
    listMonhoc: [
        { subject: "Math", score: 9 },
        { subject: "Literature", score: 7.5 },
        { subject: "English", score: 8.5 },
        { subject: "History", score: 6.5 },
    ]
};

console.log(getStudentSummary(student));
