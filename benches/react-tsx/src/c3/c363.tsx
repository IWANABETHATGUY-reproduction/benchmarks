import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1090 } from '../c10/c1090';
import { Component1091 } from '../c10/c1091';
import { Component1092 } from '../c10/c1092';

interface Item363<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode363 { Compact, Expanded, Hidden }

export interface Component363Props extends BaseProps {
  label?: string;
  initialMode?: Mode363;
  children?: ReactNode;
}

function computeItems363(seed: number, size: number): Item363[] {
  const items: Item363[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 961) % 997 });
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

export function Component363({ id, depth, className, onSelect, label = 'Component 363', initialMode = Mode363.Compact }: Component363Props) {
  const [mode, setMode] = useState<Mode363>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems363(961, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode363.Compact ? Mode363.Expanded : Mode363.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode363.Hidden) return null;

  return (
    <section className={classNames('component-363', className, mode === Mode363.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode363.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1090 id={id + '-1090'} depth={depth + 1} onSelect={onSelect} />
        <Component1091 id={id + '-1091'} depth={depth + 1} onSelect={onSelect} />
        <Component1092 id={id + '-1092'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
