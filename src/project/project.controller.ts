import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ProjectService } from './project.service';
import { ProjectDto } from './dto/project.dto';

@Controller('project')
export class ProjectController {
    constructor(
        private readonly projectService: ProjectService
    ) {}

    @Get()
    getAllProjects() {
        const allProjects = this.projectService.getProjects();
        return allProjects;
    }

    @Get(':id')
    getProjectById(@Param('id') id: string): ProjectDto | string {
        const project = this.projectService.getProjectById(id)
        return project ? project : 'Project not found';
    }

    @Post()
    createProject(@Body() project: ProjectDto): ProjectDto {
        return this.projectService.createProject(project);
    }
}
