import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Agent, AgentDocument } from '../schema/agents.schema';

@Injectable()
export class AgentsService {
    constructor(@InjectModel(Agent.name) private agentModel: Model<AgentDocument>) { }

    async findAll(): Promise<Agent[]> {
        return this.agentModel.find().exec();
    }
    // 생성 (Create) - insert API
    async create(createAgentDto: any): Promise<Agent> {
        const createdAgent = new this.agentModel(createAgentDto);
        return createdAgent.save();
    }

    // 조회 (Read) - 기존 API
    async findByHocode(hocode: string): Promise<Agent> {
        const agent = await this.agentModel.findOne({ hocode: hocode }).exec();

        if (!agent) {
            throw new NotFoundException(`Agent with hocode "${hocode}" not found.`);
        }

        return agent;
    }

    // 조회 (Read) - 기존 API
    async findByActiveKey(akey: string): Promise<Agent> {
        const agent = await this.agentModel.findOne({ activekey: akey }).exec();

        if (!agent) {
            throw new NotFoundException(`Agent with activekey "${akey}" not found.`);
        }

        return agent;
    }

    // 업데이트 (Update) - hocode 기준
    async update(hocode: string, updateAgentDto: any): Promise<Agent> {
        const updatedAgent = await this.agentModel.findOneAndUpdate({ hocode: hocode }, updateAgentDto, { new: true }).exec();

        if (!updatedAgent) {
            throw new NotFoundException(`Agent with hocode "${hocode}" not found.`);
        }

        return updatedAgent;
    }

    // 삭제 (Delete) - hocode 기준
    async delete(hocode: string): Promise<void> {
        const result = await this.agentModel.deleteOne({ hocode: hocode }).exec();

        if (result.deletedCount === 0) {
            throw new NotFoundException(`Agent with hocode "${hocode}" not found.`);
        }
    }
}