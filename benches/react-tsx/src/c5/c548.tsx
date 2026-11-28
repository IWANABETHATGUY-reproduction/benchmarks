import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1645 } from '../c16/c1645';
import { Component1646 } from '../c16/c1646';
import { Component1647 } from '../c16/c1647';

interface Item548<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode548 { Compact, Expanded, Hidden }

export interface Component548Props extends BaseProps {
  label?: string;
  initialMode?: Mode548;
  children?: ReactNode;
}

function computeItems548(seed: number, size: number): Item548[] {
  const items: Item548[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 556) % 997 });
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

export function Component548({ id, depth, className, onSelect, label = 'Component 548', initialMode = Mode548.Compact }: Component548Props) {
  const [mode, setMode] = useState<Mode548>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems548(556, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode548.Compact ? Mode548.Expanded : Mode548.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode548.Hidden) return null;

  return (
    <section className={classNames('component-548', className, mode === Mode548.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode548.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1645 id={id + '-1645'} depth={depth + 1} onSelect={onSelect} />
        <Component1646 id={id + '-1646'} depth={depth + 1} onSelect={onSelect} />
        <Component1647 id={id + '-1647'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
