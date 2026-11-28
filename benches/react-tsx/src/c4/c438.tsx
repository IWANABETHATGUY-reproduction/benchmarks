import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1315 } from '../c13/c1315';
import { Component1316 } from '../c13/c1316';
import { Component1317 } from '../c13/c1317';

interface Item438<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode438 { Compact, Expanded, Hidden }

export interface Component438Props extends BaseProps {
  label?: string;
  initialMode?: Mode438;
  children?: ReactNode;
}

function computeItems438(seed: number, size: number): Item438[] {
  const items: Item438[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 874) % 997 });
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

export function Component438({ id, depth, className, onSelect, label = 'Component 438', initialMode = Mode438.Compact }: Component438Props) {
  const [mode, setMode] = useState<Mode438>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems438(874, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode438.Compact ? Mode438.Expanded : Mode438.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode438.Hidden) return null;

  return (
    <section className={classNames('component-438', className, mode === Mode438.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode438.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1315 id={id + '-1315'} depth={depth + 1} onSelect={onSelect} />
        <Component1316 id={id + '-1316'} depth={depth + 1} onSelect={onSelect} />
        <Component1317 id={id + '-1317'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
