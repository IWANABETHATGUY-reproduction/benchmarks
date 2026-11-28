import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component583 } from '../c5/c583';
import { Component584 } from '../c5/c584';
import { Component585 } from '../c5/c585';

interface Item194<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode194 { Compact, Expanded, Hidden }

export interface Component194Props extends BaseProps {
  label?: string;
  initialMode?: Mode194;
  children?: ReactNode;
}

function computeItems194(seed: number, size: number): Item194[] {
  const items: Item194[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 777) % 997 });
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

export function Component194({ id, depth, className, onSelect, label = 'Component 194', initialMode = Mode194.Compact }: Component194Props) {
  const [mode, setMode] = useState<Mode194>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems194(777, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode194.Compact ? Mode194.Expanded : Mode194.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode194.Hidden) return null;

  return (
    <section className={classNames('component-194', className, mode === Mode194.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode194.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component583 id={id + '-583'} depth={depth + 1} onSelect={onSelect} />
        <Component584 id={id + '-584'} depth={depth + 1} onSelect={onSelect} />
        <Component585 id={id + '-585'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
