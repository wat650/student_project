import * as studentsService from "../services/students.services";


export const getStudents = (req: any, res: any) => {
    const students = studentsService.getStudents();
    res.status(200).json(students);
}

export const getStudentById = (req: any, res: any) => {

    // const {studentId, name, firstname, age} = req.params; Pour recuperer plusieurs paramètres de la requete en meme temps
    // Recuperer l'id du student à partir des paramètres de la requete (infos de l'url)
    const studentId = studentsService.getStudentById(req.params.studentId);
    res.status(200).json(studentId);
}

export const createStudent = (req: any, res: any) => {
    const {name, firstname, age} = req.body; // Recuperer les données du nouveau student à partir du corps de la requete
    const students = studentsService.createStudent(name, firstname, age);
    res.status(201).json(students);
}

export const updateStudent = (req: any, res: any) => {
    const {id} = req.params;
    const student = req.body;
    const updatedStudent = studentsService.updateStudent(id, student);
    res.status(200).json(updatedStudent);
}

export const deleteStudent = (req: any, res: any) => {
    const {id} = req.params;
    const students = studentsService.deleteStudent(id);
    res.status(200).json(students);
}