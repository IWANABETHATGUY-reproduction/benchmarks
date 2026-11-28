import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1648 } from '../c16/c1648';
import { Component1649 } from '../c16/c1649';
import { Component1650 } from '../c16/c1650';

interface Item549<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode549 { Compact, Expanded, Hidden }

export interface Component549Props extends BaseProps {
  label?: string;
  initialMode?: Mode549;
  children?: ReactNode;
}

function computeItems549(seed: number, size: number): Item549[] {
  const items: Item549[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 359) % 997 });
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

export function Component549({ id, depth, className, onSelect, label = 'Component 549', initialMode = Mode549.Compact }: Component549Props) {
  const [mode, setMode] = useState<Mode549>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems549(359, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode549.Compact ? Mode549.Expanded : Mode549.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode549.Hidden) return null;

  return (
    <section className={classNames('component-549', className, mode === Mode549.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode549.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1648 id={id + '-1648'} depth={depth + 1} onSelect={onSelect} />
        <Component1649 id={id + '-1649'} depth={depth + 1} onSelect={onSelect} />
        <Component1650 id={id + '-1650'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
