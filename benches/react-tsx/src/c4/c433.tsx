import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1300 } from '../c13/c1300';
import { Component1301 } from '../c13/c1301';
import { Component1302 } from '../c13/c1302';

interface Item433<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode433 { Compact, Expanded, Hidden }

export interface Component433Props extends BaseProps {
  label?: string;
  initialMode?: Mode433;
  children?: ReactNode;
}

function computeItems433(seed: number, size: number): Item433[] {
  const items: Item433[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 818) % 997 });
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

export function Component433({ id, depth, className, onSelect, label = 'Component 433', initialMode = Mode433.Compact }: Component433Props) {
  const [mode, setMode] = useState<Mode433>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems433(818, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode433.Compact ? Mode433.Expanded : Mode433.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode433.Hidden) return null;

  return (
    <section className={classNames('component-433', className, mode === Mode433.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode433.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1300 id={id + '-1300'} depth={depth + 1} onSelect={onSelect} />
        <Component1301 id={id + '-1301'} depth={depth + 1} onSelect={onSelect} />
        <Component1302 id={id + '-1302'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
