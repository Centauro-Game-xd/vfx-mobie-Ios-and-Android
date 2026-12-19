const destructionRing = new Effect(22, e => {
    Draw.color(e.color);
    Lines.stroke(2 * e.fout());
    Lines.circle(e.x, e.y, 2 + e.fin() * 12);
    Fill.circle(e.x, e.y, 1.5 * e.fout());
    Draw.color();
});

Events.on(ClientLoadEvent, () => {
    Vars.ui.settings.addCategory("VFX Mobile", table => {
        table.checkPref("vfxm-unit-effects", true);
        table.checkPref("vfxm-building-effects", true);
    });
});

Events.on(UnitDestroyEvent, event => {
    if (!Core.settings.getBool("vfxm-unit-effects", true)) return;

    const unit = event.unit;
    destructionRing.at(unit.x, unit.y, unit.team.color);
});

Events.on(BuildingBulletDestroyEvent, event => {
    if (!Core.settings.getBool("vfxm-building-effects", true)) return;

    const build = event.build;
    destructionRing.at(build.x, build.y, build.team.color);
});
