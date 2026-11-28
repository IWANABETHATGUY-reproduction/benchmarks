import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component979 } from '../c9/c979';
import { Component980 } from '../c9/c980';
import { Component981 } from '../c9/c981';

interface Item326<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode326 { Compact, Expanded, Hidden }

export interface Component326Props extends BaseProps {
  label?: string;
  initialMode?: Mode326;
  children?: ReactNode;
}

function computeItems326(seed: number, size: number): Item326[] {
  const items: Item326[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 316) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component326({ id, depth, className, onSelect, label = 'Component 326', initialMode = Mode326.Compact }: Component326Props) {
  const [mode, setMode] = useState<Mode326>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems326(316, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode326.Compact ? Mode326.Expanded : Mode326.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode326.Hidden) return null;

  return (
    <section className={classNames('component-326', className, mode === Mode326.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode326.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component979 id={id + '-979'} depth={depth + 1} onSelect={onSelect} />
        <Component980 id={id + '-980'} depth={depth + 1} onSelect={onSelect} />
        <Component981 id={id + '-981'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
