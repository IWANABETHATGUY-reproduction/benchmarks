import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1453 } from '../c14/c1453';
import { Component1454 } from '../c14/c1454';
import { Component1455 } from '../c14/c1455';

interface Item484<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode484 { Compact, Expanded, Hidden }

export interface Component484Props extends BaseProps {
  label?: string;
  initialMode?: Mode484;
  children?: ReactNode;
}

function computeItems484(seed: number, size: number): Item484[] {
  const items: Item484[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 43) % 997 });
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

export function Component484({ id, depth, className, onSelect, label = 'Component 484', initialMode = Mode484.Compact }: Component484Props) {
  const [mode, setMode] = useState<Mode484>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems484(43, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode484.Compact ? Mode484.Expanded : Mode484.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode484.Hidden) return null;

  return (
    <section className={classNames('component-484', className, mode === Mode484.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode484.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1453 id={id + '-1453'} depth={depth + 1} onSelect={onSelect} />
        <Component1454 id={id + '-1454'} depth={depth + 1} onSelect={onSelect} />
        <Component1455 id={id + '-1455'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
