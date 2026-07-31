import { Routes } from '@angular/router';
import { Navegacao } from './layout/navegacao/navegacao';
import { Component } from '@angular/core';
import { Home } from './pages/home/home';
import { Componentes } from './pages/componentes/componentes';
import { ComunicacaoComponentes } from './pages/comunicacao-componentes/comunicacao-componentes';
import { ControlFlow } from './pages/control-flow/control-flow';
import { DataBinding } from './pages/data-binding/data-binding';
import { Responsividade } from './pages/responsividade/responsividade';
import { Websocket } from './pages/websocket/websocket';

export const routes: Routes = [


    {
        path: '',
        component: Navegacao,
        children: [
            {
                path: 'home',
                component: Home
            },
            {
                path: 'componentes',
                component: Componentes
            },
            {
                path: 'comunicacao-componentes',
                component: ComunicacaoComponentes
            },
            {
                path: 'control-flow',
                component: ControlFlow
            },
            {
                path: 'data-binding',
                component: DataBinding
            },
            {
                path: 'responsividade',
                component: Responsividade
            },
            {
                path: 'websocket',
                component: Websocket
            }
        ]
    }

];
