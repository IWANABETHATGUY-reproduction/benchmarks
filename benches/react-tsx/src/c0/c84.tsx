import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component253 } from '../c2/c253';
import { Component254 } from '../c2/c254';
import { Component255 } from '../c2/c255';

interface Item84<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode84 { Compact, Expanded, Hidden }

export interface Component84Props extends BaseProps {
  label?: string;
  initialMode?: Mode84;
  children?: ReactNode;
}

function computeItems84(seed: number, size: number): Item84[] {
  const items: Item84[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 807) % 997 });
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

export function Component84({ id, depth, className, onSelect, label = 'Component 84', initialMode = Mode84.Compact }: Component84Props) {
  const [mode, setMode] = useState<Mode84>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems84(807, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode84.Compact ? Mode84.Expanded : Mode84.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode84.Hidden) return null;

  return (
    <section className={classNames('component-84', className, mode === Mode84.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode84.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component253 id={id + '-253'} depth={depth + 1} onSelect={onSelect} />
        <Component254 id={id + '-254'} depth={depth + 1} onSelect={onSelect} />
        <Component255 id={id + '-255'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
