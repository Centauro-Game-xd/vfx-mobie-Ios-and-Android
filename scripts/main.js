const destructionBurst = new Effect(28, e => {
    const progress = e.fin();
    const fade = e.fout();
    const radius = 3 + progress * 18;

    Draw.color(e.color);
    Lines.stroke(2.2 * fade);
    Lines.circle(e.x, e.y, radius);
    Lines.stroke(1.1 * fade);
    Lines.circle(e.x, e.y, radius * 0.62);
    Fill.circle(e.x, e.y, 2 * fade);

    const rays = Core.settings.getBool("vfxm-detailed-effects", false) ? 8 : 4;
    for (let i = 0; i < rays; i++) {
        const angle = e.rotation + i * 360 / rays;
        const start = radius * 0.45;
        const end = radius + 5 * fade;
        Lines.line(
            e.x + Angles.trnsx(angle, start),
            e.y + Angles.trnsy(angle, start),
            e.x + Angles.trnsx(angle, end),
            e.y + Angles.trnsy(angle, end)
        );
        Fill.circle(
            e.x + Angles.trnsx(angle, end),
            e.y + Angles.trnsy(angle, end),
            1.2 * fade
        );
    }

    Draw.color();
});

Events.on(ClientLoadEvent, () => {
    Vars.ui.settings.addCategory("VFX Mobile", table => {
        table.checkPref("vfxm-unit-effects", true);
        table.checkPref("vfxm-building-effects", true);
        table.checkPref("vfxm-detailed-effects", false);
    });
});

Events.on(UnitDestroyEvent, event => {
    if (!Core.settings.getBool("vfxm-unit-effects", true)) return;

    const unit = event.unit;
    destructionBurst.at(unit.x, unit.y, Mathf.random(360), unit.team.color);
});

Events.on(BuildingBulletDestroyEvent, event => {
    if (!Core.settings.getBool("vfxm-building-effects", true)) return;

    const build = event.build;
    destructionBurst.at(build.x, build.y, Mathf.random(360), build.team.color);
});
