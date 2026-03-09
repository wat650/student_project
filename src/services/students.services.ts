import { get } from "http";
import { Student, students } from "../mocks/students.mock";

export const getStudents = () => {
    return students;
}

export const getStudentById = (id: string) => {
    // La méthode find() retourne la première valeur trouvée dans le tableau qui respecte la condition donnée.
    //parcourir le tableau students et trouver le student qui a l'id égal à celui passé en paramètre
    return students.find((student) => student.id.toString() === id);
}


export const createStudent = (newName: string, firstname: string, age: number) => {
    const newStudent : Student = {
        name: newName, // parametre et valeur
        firstname: firstname,
        age: age,
        id: students.length + 1, // L'id du nouveau student est égal à la longueur du tableau + 1
    };

    students.push(newStudent); // Ajouter le nouveau student au tableau students

    return getStudents(); // Retourne la liste des students après l'ajout du nouveau student

    
}


export const updateStudent = (id: string, student: Omit<Student, 'id'>) => { //Omettre l'id du student à mettre à jour car l'id ne doit pas être modifié
    const studentToUpdate = getStudentById(id); // Trouver l'index du student à mettre à jour

    if (studentToUpdate) { // Si le student existe, mettre à jour ses informations
        studentToUpdate.name = student.name;
        studentToUpdate.firstname = student.firstname;
        studentToUpdate.age = student.age;
        studentToUpdate.id = parseInt(id);  // Convertir l'id en nombre entier

        return studentToUpdate; // Retourner le student mis à jour
    }

}

export const deleteStudent = (id: string) => {
    
    const studentId = students.findIndex((student) => student.id.toString() === id); // Trouver l'index du student à supprimer
    
    if (studentId === -1) { // Si le student n'existe pas, retourner null
        return null;
    }

    // Dans ce cas, la méthode splice() est utilisée pour supprimer un élément du tableau students à l'index studentId.
    // Cette méthode dit a partir de l'index studentId, supprimer 1 élément du tableau students.
    students.splice(studentId, 1); // Supprimer le student du tableau students

    return getStudents(); // Retourner la liste des students après la suppression du student
}

