"use client";
import {useEffect} from 'react';
export default function ViewportResources(){
 useEffect(()=>{const visibility=()=>document.documentElement.toggleAttribute('data-indus-background-tab',document.hidden);visibility();document.addEventListener('visibilitychange',visibility);return()=>{document.removeEventListener('visibilitychange',visibility);document.documentElement.removeAttribute('data-indus-background-tab');};},[]);
 return null;
}
