import { Controller, Get, Post, Put, Delete, Param, Body, NotFoundException, HttpStatus, HttpCode } from '@nestjs/common';
import { AgentsService } from './agents.service';
import { Agent } from '../schema/agents.schema';

@Controller('agents')
export class AgentsController {
    constructor(private readonly agentsService: AgentsService) { }

    @Get()
    async findAllAgents(): Promise<Agent[]> {
        return this.agentsService.findAll();
    }
    // 기존 조회 API (Read)
    @Get('code/:hocode')
    async findAgentByHocode(@Param('hocode') hocode: string): Promise<Agent> {
        return this.agentsService.findByHocode(hocode);
    }

    @Get('key/:activekey')
    async findAgentByActiveKey(@Param('activekey') akey: string): Promise<Agent> {
        return this.agentsService.findByActiveKey(akey);
    }

    // 생성 API (Create)
    @Post()
    async createAgent(@Body() createAgentDto: Agent): Promise<Agent> {
        return this.agentsService.create(createAgentDto);
    }

    // 업데이트 API (Update)
    @Put(':hocode')
    async updateAgent(@Param('hocode') hocode: string, @Body() updateAgentDto: any):
        Promise<Agent> {

        console.log(updateAgentDto);

        return this.agentsService.update(hocode, updateAgentDto);
    }

    // 삭제 API (Delete)
    @Delete(':hocode')
    @HttpCode(HttpStatus.NO_CONTENT) // 204 No Content 반환
    async deleteAgent(@Param('hocode') hocode: string): Promise<void> {
        await this.agentsService.delete(hocode);
    }
}