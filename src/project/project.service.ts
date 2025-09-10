import { Injectable } from '@nestjs/common';
import { Project } from './model/project.interface';

@Injectable()
export class ProjectService {

    constructor() {}
    private projects: Project[] = [];

    getProjects() {
        return this.projects;
    }

    getProjectById(id: string): Project | undefined {
        return this.projects.find(project => project.id === id);
    }

    createProject(project: Project): Project {
        this.projects.push(project);
        return project;
    }
}
