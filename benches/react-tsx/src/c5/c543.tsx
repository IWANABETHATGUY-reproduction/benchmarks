import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1630 } from '../c16/c1630';
import { Component1631 } from '../c16/c1631';
import { Component1632 } from '../c16/c1632';

interface Item543<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode543 { Compact, Expanded, Hidden }

export interface Component543Props extends BaseProps {
  label?: string;
  initialMode?: Mode543;
  children?: ReactNode;
}

function computeItems543(seed: number, size: number): Item543[] {
  const items: Item543[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 952) % 997 });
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

export function Component543({ id, depth, className, onSelect, label = 'Component 543', initialMode = Mode543.Compact }: Component543Props) {
  const [mode, setMode] = useState<Mode543>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems543(952, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode543.Compact ? Mode543.Expanded : Mode543.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode543.Hidden) return null;

  return (
    <section className={classNames('component-543', className, mode === Mode543.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode543.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1630 id={id + '-1630'} depth={depth + 1} onSelect={onSelect} />
        <Component1631 id={id + '-1631'} depth={depth + 1} onSelect={onSelect} />
        <Component1632 id={id + '-1632'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
