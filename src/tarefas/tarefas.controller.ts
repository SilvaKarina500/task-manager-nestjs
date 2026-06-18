import { 
    Controller,
    Body,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Post,
    Put

} from '@nestjs/common';
import { CreateTarefaDto } from './dto/create-tarefa.dto';
import { UpdateTarefaDto } from './dto/update-tarefa.dto';
import { TarefasService } from './tarefas.service';
import { createTracing } from 'trace_events';

@Controller('tarefas')
    export class TarefasController {
constructor(private readonly TarefasService: TarefasService) {}

@Post()
criar(@Body() CreateTarefaDto: CreateTarefaDto){
    return this.TarefasService.criar(CreateTarefaDto);
}

@Get()
listar() {
    return this.TarefasService.listar();
}

@Get(':id')
buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.TarefasService.buscarPorId(id);
}

@Put(':id')
atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() UpdateTarefaDto:UpdateTarefaDto
){
    return this.TarefasService.atualizar(id, UpdateTarefaDto);
}

@Delete(':id')
remover(@Param('id', ParseIntPipe) id: number){
    return this.TarefasService.remover(id);
}
}
