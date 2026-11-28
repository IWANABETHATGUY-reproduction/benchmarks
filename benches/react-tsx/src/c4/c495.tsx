import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1486 } from '../c14/c1486';
import { Component1487 } from '../c14/c1487';
import { Component1488 } from '../c14/c1488';

interface Item495<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode495 { Compact, Expanded, Hidden }

export interface Component495Props extends BaseProps {
  label?: string;
  initialMode?: Mode495;
  children?: ReactNode;
}

function computeItems495(seed: number, size: number): Item495[] {
  const items: Item495[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 362) % 997 });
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

export function Component495({ id, depth, className, onSelect, label = 'Component 495', initialMode = Mode495.Compact }: Component495Props) {
  const [mode, setMode] = useState<Mode495>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems495(362, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode495.Compact ? Mode495.Expanded : Mode495.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode495.Hidden) return null;

  return (
    <section className={classNames('component-495', className, mode === Mode495.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode495.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1486 id={id + '-1486'} depth={depth + 1} onSelect={onSelect} />
        <Component1487 id={id + '-1487'} depth={depth + 1} onSelect={onSelect} />
        <Component1488 id={id + '-1488'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
