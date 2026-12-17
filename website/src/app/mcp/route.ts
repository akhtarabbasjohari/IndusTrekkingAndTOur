import {handlePost,unsupported} from '@/lib/agent-discovery/runtime';
export async function POST(request:Request){return handlePost(request);}
export async function GET(request:Request){return unsupported(request);}
export async function DELETE(request:Request){return unsupported(request);}
