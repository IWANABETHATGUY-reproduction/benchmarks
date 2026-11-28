import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1012 } from '../c10/c1012';
import { Component1013 } from '../c10/c1013';
import { Component1014 } from '../c10/c1014';

interface Item337<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode337 { Compact, Expanded, Hidden }

export interface Component337Props extends BaseProps {
  label?: string;
  initialMode?: Mode337;
  children?: ReactNode;
}

function computeItems337(seed: number, size: number): Item337[] {
  const items: Item337[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 463) % 997 });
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

export function Component337({ id, depth, className, onSelect, label = 'Component 337', initialMode = Mode337.Compact }: Component337Props) {
  const [mode, setMode] = useState<Mode337>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems337(463, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode337.Compact ? Mode337.Expanded : Mode337.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode337.Hidden) return null;

  return (
    <section className={classNames('component-337', className, mode === Mode337.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode337.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1012 id={id + '-1012'} depth={depth + 1} onSelect={onSelect} />
        <Component1013 id={id + '-1013'} depth={depth + 1} onSelect={onSelect} />
        <Component1014 id={id + '-1014'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
