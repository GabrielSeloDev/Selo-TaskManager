
create table if not exists tb_grupoTarefa (
    id_grupo integer primary key autoincrement,
    nome text not null,
    cor_grupo text not null
);

create table if not exists tb_tarefa (
    id_tarefa integer primary key autoincrement,
    nome text not null,
    descricao text,
    status_tarefa integer default 0,
    data_prevista text not null,
    hora_prevista text,
    id_grupo_fk integer,
    foreign key (id_grupo_fk) references tb_grupoTarefa(id_grupo)
);

