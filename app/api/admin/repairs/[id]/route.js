import{NextResponse}from'next/server';import{getSql}from'@/lib/db';import{requireAdmin}from'@/lib/admin';import{REPAIR_STATUSES}from'@/lib/settings';const runtime='nodejs';async function PATCH(_0x34e96d,{params:_0x323ccd}){const _0x162233=requireAdmin('repairs');if(_0x162233)return _0x162233;try{const _0x39509c=await _0x34e96d['json']();if(_0x39509c['status']&&!REPAIR_STATUSES['includes'](_0x39509c['status']))return NextResponse['json']({'error':'\u062D\u0627\u0644\u0629\x20\u063A\u064A\u0631\x20\u0635\u062D\u064A\u062D\u0629'},{'status':0x190});return await getSql()`
      UPDATE repairs SET
        status = COALESCE(${_0x39509c['status']??null}, status),
        cost = COALESCE(${_0x39509c['cost']!=null&&_0x39509c['cost']!==''?Number(_0x39509c['cost']):null}, cost),
        tech_notes = COALESCE(${_0x39509c['tech_notes']??null}, tech_notes),
        updated_at = now()
      WHERE id = ${Number(_0x323ccd['id'])}`,NextResponse['json']({'ok':!![]});}catch{return NextResponse['json']({'error':'\u062A\u0639\u0630\u0631\x20\u0627\u0644\u062A\u062D\u062F\u064A\u062B'},{'status':0x1f4});}}export{PATCH,runtime};