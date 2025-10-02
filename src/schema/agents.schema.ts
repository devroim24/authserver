import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AgentDocument = Agent & Document;

@Schema()
export class Agent {
    @Prop({ required: true, unique: true })
    hocode: string;

    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    rsserver: string;

    @Prop({ required: true })
    ccserver: string;

    @Prop({ required: true })
    dbserver: string;

    @Prop({ required: true })
    active: string;

    @Prop({ required: true })
    activekey: string;
}

export const AgentSchema = SchemaFactory.createForClass(Agent);