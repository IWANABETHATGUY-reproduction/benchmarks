import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component640 } from '../c6/c640';
import { Component641 } from '../c6/c641';
import { Component642 } from '../c6/c642';

interface Item213<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode213 { Compact, Expanded, Hidden }

export interface Component213Props extends BaseProps {
  label?: string;
  initialMode?: Mode213;
  children?: ReactNode;
}

function computeItems213(seed: number, size: number): Item213[] {
  const items: Item213[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 163) % 997 });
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

export function Component213({ id, depth, className, onSelect, label = 'Component 213', initialMode = Mode213.Compact }: Component213Props) {
  const [mode, setMode] = useState<Mode213>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems213(163, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode213.Compact ? Mode213.Expanded : Mode213.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode213.Hidden) return null;

  return (
    <section className={classNames('component-213', className, mode === Mode213.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode213.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component640 id={id + '-640'} depth={depth + 1} onSelect={onSelect} />
        <Component641 id={id + '-641'} depth={depth + 1} onSelect={onSelect} />
        <Component642 id={id + '-642'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
